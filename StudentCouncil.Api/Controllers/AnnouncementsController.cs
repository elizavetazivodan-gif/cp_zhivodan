using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentCouncil.Api.Data;
using StudentCouncil.Api.Models;

namespace StudentCouncil.Api.Controllers
{
    // CRUD-контролер для анонсів і подій
    [Route("api/[controller]")]
    [ApiController]
    public class AnnouncementsController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Dependency Injection контексту БД
        public AnnouncementsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Announcements?status=Active — список анонсів, свіжіші за датою події вище
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Announcement>>> GetAnnouncements([FromQuery] string? status)
        {
            var query = _context.Announcements.AsQueryable();

            // фільтр за статусом (Active / Archived), якщо передали
            if (!string.IsNullOrEmpty(status))
            {
                query = query.Where(a => a.PublicationStatus == status);
            }

            return await query.OrderByDescending(a => a.EventDate).ToListAsync();
        }

        // GET: api/Announcements/{id} — один анонс по Id
        [HttpGet("{id}")]
        public async Task<ActionResult<Announcement>> GetAnnouncement(int id)
        {
            var announcement = await _context.Announcements.FindAsync(id);
            if (announcement == null) return NotFound();

            return announcement;
        }

        // POST: api/Announcements — створити анонс і повернути 201 з посиланням на нього
        [HttpPost]
        public async Task<ActionResult<Announcement>> CreateAnnouncement(Announcement announcement)
        {
            _context.Announcements.Add(announcement);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAnnouncement), new { id = announcement.Id }, announcement);
        }

        // PUT: api/Announcements/{id} — повне оновлення анонсу (поля або статуси)
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAnnouncement(int id, Announcement announcement)
        {
            // Id в URL має збігатися з Id в об'єкті
            if (id != announcement.Id) return BadRequest();

            _context.Entry(announcement).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Announcements/{id} — видалення анонсу по Id
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAnnouncement(int id)
        {
            var announcement = await _context.Announcements.FindAsync(id);
            if (announcement == null) return NotFound();

            _context.Announcements.Remove(announcement);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
