using System.Text.Encodings.Web;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentCouncil.Api.Data;
using StudentCouncil.Api.Models;

namespace StudentCouncil.Api.Controllers
{
    // контролер опитувань, голосів і відповідей на анкети
    [Route("api/[controller]")]
    [ApiController]
    public class PollsController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Dependency Injection контексту БД
        public PollsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Polls — опитування з підрахунком голосів по кожному варіанту
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetPolls()
        {
            var polls = await _context.Polls
                .Include(p => p.Votes)
                .ToListAsync();

            // прорахування загальної кількості голосів і розбивка за індексом варіанта
            var result = polls.Select(p => new
            {
                p.Id,
                p.Title,
                p.QuestionText,
                p.OptionsJson,
                p.IsActive,
                TotalVotes = p.Votes.Count,
                Results = p.Votes
                    .GroupBy(v => v.OptionIndex)
                    .ToDictionary(g => g.Key, g => g.Count())
            });

            return Ok(result);
        }

        // POST: api/Polls — створення нового опитування
        [HttpPost]
        public async Task<ActionResult<Poll>> CreatePoll(Poll poll)
        {
            _context.Polls.Add(poll);
            await _context.SaveChangesAsync();
            return Ok(poll);
        }

        // POST: api/Polls/5/vote — запис голосу у відкрите опитування
        [HttpPost("{id}/vote")]
        public async Task<IActionResult> Vote(int id, [FromBody] int optionIndex)
        {
            // перевірка чи є опитування і чи не закрите воно
            var poll = await _context.Polls.FindAsync(id);
            if (poll == null) return NotFound("Опитування не знайдено.");
            if (!poll.IsActive) return BadRequest("Опитування вже закрито.");

            var vote = new Vote
            {
                PollId = id,
                OptionIndex = optionIndex,
                VoteDate = DateTime.UtcNow
            };

            _context.Votes.Add(vote);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Ваш голос враховано!" });
        }

        // DELETE: api/Polls/5 — видалити опитування по Id
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePoll(int id)
        {
            var poll = await _context.Polls.FindAsync(id);
            if (poll == null) return NotFound();

            _context.Polls.Remove(poll);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // POST: api/Polls/{id}/responses — зберегти розширені відповіді анкети як JSON
        [HttpPost("{id}/responses")]
        public async Task<IActionResult> SubmitPollResponse(int id, [FromBody] object answers)
        {
            var poll = await _context.Polls.FindAsync(id);
            if (poll == null) return NotFound("Опитування не знайдено.");
            if (!poll.IsActive) return BadRequest("Опитування вже закрито.");

            // без екранування кирилиці у \uXXXX, щоб у БД читалось нормально
            var jsonOptions = new JsonSerializerOptions
            {
                Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
            };

            var response = new PollResponse
            {
                PollId = id,
                AnswersJson = JsonSerializer.Serialize(answers, jsonOptions),
                SubmittedAt = DateTime.UtcNow
            };

            _context.PollResponses.Add(response);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Відповіді анкети збережено!", id = response.Id });
        }
    }
}
