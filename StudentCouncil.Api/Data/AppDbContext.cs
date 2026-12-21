using Microsoft.EntityFrameworkCore;
using StudentCouncil.Api.Models;

namespace StudentCouncil.Api.Data
{
    // контекст EF Core для роботи з таблицями student_council_db
    public class AppDbContext : DbContext
    {
        // передача параметрів підключення у базовий DbContext
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // таблиці БД
        public DbSet<Announcement> Announcements { get; set; }
        public DbSet<Application> Applications { get; set; }
        public DbSet<Poll> Polls { get; set; }
        public DbSet<Vote> Votes { get; set; }
        public DbSet<Proposal> Proposals { get; set; }
        public DbSet<CouncilMember> CouncilMembers { get; set; }
        public DbSet<PollResponse> PollResponses { get; set; }
    }
}
