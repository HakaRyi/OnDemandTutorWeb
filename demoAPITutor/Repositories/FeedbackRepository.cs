using demoAPITutor.Data;
using demoAPITutor.Models;
using Microsoft.EntityFrameworkCore;

namespace demoAPITutor.Repositories
{
    public class FeedbackRepository : IFeedbackRepository
    {
        private readonly ApplicationDbContext _context;

        public FeedbackRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Feedback>> GetAllAsync()
        {
            return await _context.Feedbacks
                .Include(f => f.Student)
                .Include(f => f.Tutor)
                .ToListAsync();
        }

        public async Task<Feedback?> GetByIdAsync(int id)
        {
            return await _context.Feedbacks
                .Include(f => f.Student)
                .Include(f => f.Tutor)
                .FirstOrDefaultAsync(f => f.Id == id);
        }

        public async Task<IEnumerable<Feedback>> GetByStudentIdAsync(int studentId)
        {
            return await _context.Feedbacks
                .Include(f => f.Student)
                .Include(f => f.Tutor)
                .Where(f => f.StudentId == studentId)
                .ToListAsync();
        }

        public async Task<IEnumerable<Feedback>> GetByTutorIdAsync(int tutorId)
        {
            return await _context.Feedbacks
                .Include(f => f.Student)
                .Include(f => f.Tutor)
                .Where(f => f.TutorId == tutorId)
                .ToListAsync();
        }

        public async Task<IEnumerable<Feedback>> GetLowRatingFeedbacksAsync()
        {
            return await _context.Feedbacks
                .Include(f => f.Student)
                .Include(f => f.Tutor)
                .Where(f => f.Rating < 3)
                .OrderBy(f => f.CreatedAt)
                .ToListAsync();
        }

        public async Task<IEnumerable<Feedback>> GetLowRatingFeedbacksByTutorIdAsync(int tutorId)
        {
            return await _context.Feedbacks
                .Include(f => f.Student)
                .Include(f => f.Tutor)
                .Where(f => f.TutorId == tutorId && f.Rating < 2)
                .OrderBy(f => f.CreatedAt)
                .ToListAsync();
        }

        public async Task<Feedback> CreateAsync(Feedback feedback)
        {
            feedback.CreatedAt = DateTime.UtcNow;
            _context.Feedbacks.Add(feedback);
            await _context.SaveChangesAsync();
            return feedback;
        }

        public async Task<Feedback> UpdateAsync(Feedback feedback)
        {
            _context.Feedbacks.Update(feedback);
            await _context.SaveChangesAsync();
            return feedback;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var feedback = await _context.Feedbacks.FindAsync(id);
            if (feedback == null)
                return false;

            _context.Feedbacks.Remove(feedback);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ExistsAsync(int id)
        {
            return await _context.Feedbacks.AnyAsync(f => f.Id == id);
        }

        public async Task<double> GetAverageRatingByTutorIdAsync(int tutorId)
        {
            var feedbacks = await _context.Feedbacks
                .Where(f => f.TutorId == tutorId)
                .ToListAsync();

            if (!feedbacks.Any())
                return 0;

            return feedbacks.Average(f => f.Rating);
        }
    
}
}
