using System.ComponentModel.DataAnnotations;

namespace StudentCouncil.Api.Models
{
    // модель учасника студентської ради для сторінки "Про нас"
    public class CouncilMember
    {
        public int Id { get; set; }

        [Required, MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required, MaxLength(100)]
        public string Position { get; set; } = string.Empty;

        // посилання на фото/аватар (якщо порожнє — на клієнті підставиться стандартне)
        [MaxLength(500)]
        public string? AvatarUrl { get; set; }

        // контакт у Telegram 
        [MaxLength(50)]
        public string? TelegramTag { get; set; }

        // порядковий номер для сортування списку
        public int DisplayOrder { get; set; }
    }
}
