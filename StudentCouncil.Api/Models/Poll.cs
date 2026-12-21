using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace StudentCouncil.Api.Models
{
    // модель опитування для студентів
    public class Poll
    {
        public int Id { get; set; }

        [Required, MaxLength(150)]
        public string Title { get; set; } = string.Empty;

        [Required, MaxLength(500)]
        public string QuestionText { get; set; } = string.Empty;

        // варіанти відповідей зберігаємо як JSON-масив у стовпці типу json
        [Required, Column(TypeName = "json")]
        public string OptionsJson { get; set; } = "[]";

        // чи відкрите опитування для голосування
        public bool IsActive { get; set; } = true;

        // голоси, віддані в цьому опитуванні (зв'язок 1 до багатьох)
        public ICollection<Vote> Votes { get; set; } = new List<Vote>();
    }
}
