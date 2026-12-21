namespace StudentCouncil.Api.Models
{
    // модель окремого голосу в опитуванні
    public class Vote
    {
        public int Id { get; set; }

        // зовнішній ключ на опитування і навігаційна властивість
        public int PollId { get; set; }
        public Poll? Poll { get; set; }

        // індекс обраного варіанта відповіді
        public int OptionIndex { get; set; }

        // час голосування у UTC
        public DateTime VoteDate { get; set; } = DateTime.UtcNow;
    }
}
