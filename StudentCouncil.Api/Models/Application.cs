using System.ComponentModel.DataAnnotations;

namespace StudentCouncil.Api.Models
{
    // модель заявки студента на подію або волонтерську ініціативу
    public class Application
    {
        public int Id { get; set; }

        // зовнішній ключ на анонс і навігаційна властивість
        public int AnnouncementId { get; set; }
        public Announcement? Announcement { get; set; }

        [Required, MaxLength(150)]
        public string StudentFullName { get; set; } = string.Empty;

        // назва групи 
        [Required, MaxLength(20)]
        public string Group { get; set; } = string.Empty;

        // телефон або нікнейм у Telegram
        [Required, MaxLength(100)]
        public string Contact { get; set; } = string.Empty;

        // час реєстрації у UTC
        public DateTime RegistrationDate { get; set; } = DateTime.UtcNow;
    }
}
