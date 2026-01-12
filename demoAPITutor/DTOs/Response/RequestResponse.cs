namespace demoAPITutor.DTOs.Response
{
    public class RequestResponse
    {
        public int Id { get; set; }
        public string SenderName { get; set; }
        public string? SenderAvt { get; set; }
        public int PostId { get; set; }
        public string Description { get; set; }
        public string ReceiverName { get; set; }
        public DateTime CreatedAt { get; set; }
        public string RequestStatus { get; set; }
    }
}
