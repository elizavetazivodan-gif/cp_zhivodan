using System.ComponentModel.DataAnnotations;

namespace StudentCouncil.Api.Models
{
    // модель пропозиції або ідеї від студента
    public class Proposal
    {
        public int Id { get; set; }

        // текст ідеї чи звернення
        [Required, MaxLength(1000)]
        public string IdeaText { get; set; } = string.Empty;

        // опціональний контакт для зворотного зв'язку (якщо не анонімно)
        [MaxLength(100)]
        public string? ContactInfo { get; set; }

        // час надсилання пропозиції у UTC
        public DateTime SubmissionDate { get; set; } = DateTime.UtcNow;
    }
}
