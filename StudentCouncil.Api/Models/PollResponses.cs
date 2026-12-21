using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace StudentCouncil.Api.Models;

// таблиця розширених відповідей на опитування в MySQL
[Table("PollResponses")]
public class PollResponse
{
    [Key]
    public int Id { get; set; } // первинний ключ, автоінкремент

    public int PollId { get; set; } // зовнішній ключ на опитування (Polls.Id)

    [Required]
    public string AnswersJson { get; set; } = string.Empty; // відповіді у форматі JSON

    public DateTime SubmittedAt { get; set; } = DateTime.UtcNow; // дата та час подання (UTC)

    [ForeignKey(nameof(PollId))]
    public Poll? Poll { get; set; } // навігаційна властивість до опитування
}
