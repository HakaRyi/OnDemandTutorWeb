namespace demoAPITutor.DTOs.Response
{
    public class FeedbackResponse
    {
        public int Id { get; set; }
        public int Rating { get; set; }
        public string Description { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        //public int StudentId { get; set; }
        public string StudentName { get; set; } = string.Empty;
        //public int TutorId { get; set; }
        public string TutorName { get; set; } = string.Empty;
    }
}
