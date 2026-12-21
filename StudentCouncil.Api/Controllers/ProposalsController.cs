using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentCouncil.Api.Data;
using StudentCouncil.Api.Models;

namespace StudentCouncil.Api.Controllers
{
    // контролер студентських пропозицій та ідей
    [Route("api/[controller]")]
    [ApiController]
    public class ProposalsController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Dependency Injection контексту БД
        public ProposalsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Proposals — список ідей (свіжіші зверху)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Proposal>>> GetProposals()
        {
            return await _context.Proposals
                .OrderByDescending(p => p.SubmissionDate)
                .ToListAsync();
        }

        // POST: api/Proposals — збереження нової пропозиції студента
        [HttpPost]
        public async Task<ActionResult<Proposal>> SubmitProposal(Proposal proposal)
        {
            // фіксування часу подання в UTC і написання в БД
            proposal.SubmissionDate = DateTime.UtcNow;
            _context.Proposals.Add(proposal);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Дякуємо! Вашу пропозицію надіслано." });
        }
    }
}
