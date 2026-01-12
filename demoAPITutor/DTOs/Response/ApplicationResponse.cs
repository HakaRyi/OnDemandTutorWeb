using demoAPITutor.Models;
using System;

namespace demoAPITutor.DTOs.Response
{
    public class ApplicationResponse
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string FullName { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public string Status { get; set; }
        
    }
}