using demoAPITutor.Models;

namespace demoAPITutor.Repositories
{
    public interface IFeedbackRepository
    {
        Task<IEnumerable<Feedback>> GetAllAsync();
        Task<Feedback?> GetByIdAsync(int id);
        Task<IEnumerable<Feedback>> GetByStudentIdAsync(int studentId);
        Task<IEnumerable<Feedback>> GetByTutorIdAsync(int tutorId);
        Task<IEnumerable<Feedback>> GetLowRatingFeedbacksAsync();
        Task<IEnumerable<Feedback>> GetLowRatingFeedbacksByTutorIdAsync(int tutorId);
        Task<Feedback> CreateAsync(Feedback feedback);
        Task<Feedback> UpdateAsync(Feedback feedback);
        Task<bool> DeleteAsync(int id);
        Task<bool> ExistsAsync(int id);
        Task<double> GetAverageRatingByTutorIdAsync(int tutorId);
    }
}
