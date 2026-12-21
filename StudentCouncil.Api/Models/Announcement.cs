using System.ComponentModel.DataAnnotations;

namespace StudentCouncil.Api.Models
{
    // модель сутності "Анонс / подія" у БД
    public class Announcement
    {
        public int Id { get; set; }

        [Required, MaxLength(150)]
        public string Title { get; set; } = string.Empty;

        [Required, MaxLength(2000)]
        public string Description { get; set; } = string.Empty;

        // дата та час проведення події
        public DateTime EventDate { get; set; }

        // опціональне посилання на постер
        [MaxLength(500)]
        public string? PosterUrl { get; set; }

        // чи відкритий прийом заявок
        public bool IsRegistrationOpen { get; set; } = true;

        // статус публікації: "Active" або "Archived"
        [Required, MaxLength(20)]
        public string PublicationStatus { get; set; } = "Active";

        // навігаційна колекція заявок на цей анонс (зв'язок 1 до багатьох)
        public ICollection<Application> Applications { get; set; } = new List<Application>();
    }
}
