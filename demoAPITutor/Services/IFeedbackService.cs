using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;

namespace demoAPITutor.Services
{
    public interface IFeedbackService
    {
        Task<IEnumerable<FeedbackResponse>> GetAllFeedbacksAsync();
        Task<FeedbackResponse?> GetFeedbackByIdAsync(int id);
        Task<IEnumerable<FeedbackResponse>> GetFeedbacksByStudentIdAsync(int studentId);
        Task<IEnumerable<FeedbackResponse>> GetFeedbacksByTutorIdAsync(int tutorId);
        Task<IEnumerable<FeedbackResponse>> GetLowRatingFeedbacksAsync();

        Task<IEnumerable<FeedbackResponse>> GetLowRatingFeedbacksByTutorIdAsync(int tutorId);
        Task<FeedbackResponse> CreateFeedbackAsync(CreateFeedbackRequest request);
        Task<FeedbackResponse?> UpdateFeedbackAsync(int id, UpdateFeedbackRequest request);
        Task<bool> DeleteFeedbackAsync(int id);
        Task<double> GetAverageRatingByTutorIdAsync(int tutorId);
    }
}
