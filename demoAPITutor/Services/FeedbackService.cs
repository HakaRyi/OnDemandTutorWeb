using Azure.Core;
using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Enums;
using demoAPITutor.Models;
using demoAPITutor.Repositories;

namespace demoAPITutor.Services
{
    public class FeedbackService : IFeedbackService
    {
        private readonly IFeedbackRepository _feedbackRepository;
        private readonly IUserRepository _userRepository;
        public FeedbackService(IFeedbackRepository feedbackRepository, IUserRepository userRepository)
        {
            _feedbackRepository = feedbackRepository;
            _userRepository = userRepository;
        }

        public async Task<IEnumerable<FeedbackResponse>> GetAllFeedbacksAsync()
        {
            var feedbacks = await _feedbackRepository.GetAllAsync();
            return feedbacks.Select(MapToResponseDTO);
        }

        public async Task<FeedbackResponse?> GetFeedbackByIdAsync(int id)
        {
            var feedback = await _feedbackRepository.GetByIdAsync(id);
            return feedback != null ? MapToResponseDTO(feedback) : null;
        }

        public async Task<IEnumerable<FeedbackResponse>> GetFeedbacksByStudentIdAsync(int studentId)
        {
            var student = await _userRepository.GetByIdAsync(studentId);
            if (student == null)
                throw new ArgumentException($"Student with ID {studentId} not found.");
            if (student.Role != UserRole.Student)
                throw new ArgumentException($"User with ID {studentId} is not a student.");
            var feedbacks = await _feedbackRepository.GetByStudentIdAsync(studentId);
            return feedbacks.Select(MapToResponseDTO);
        }

        public async Task<IEnumerable<FeedbackResponse>> GetFeedbacksByTutorIdAsync(int tutorId)
        {
            var tutor = await _userRepository.GetByIdAsync(tutorId);
            if (tutor == null)
                throw new ArgumentException($"Tutor with ID {tutorId} not found.");
            if (tutor.Role != UserRole.Tutor)
                throw new ArgumentException($"User with ID {tutorId} is not a tutor.");
            var feedbacks = await _feedbackRepository.GetByTutorIdAsync(tutorId);
            return feedbacks.Select(MapToResponseDTO);
        }

        public async Task<IEnumerable<FeedbackResponse>> GetLowRatingFeedbacksAsync()
        {
            var feedbacks = await _feedbackRepository.GetLowRatingFeedbacksAsync();
            return feedbacks.Select(MapToResponseDTO);
        }

        public async Task<IEnumerable<FeedbackResponse>> GetLowRatingFeedbacksByTutorIdAsync(int tutorId)
        {
            var tutor = await _userRepository.GetByIdAsync(tutorId);
            if (tutor == null)
                throw new ArgumentException($"Tutor with ID {tutorId} not found.");
            if (tutor.Role != UserRole.Tutor)
                throw new ArgumentException($"User with ID {tutorId} is not a tutor.");
            var feedbacks = await _feedbackRepository.GetLowRatingFeedbacksByTutorIdAsync(tutorId);
            return feedbacks.Select(MapToResponseDTO);
        }

        public async Task<FeedbackResponse> CreateFeedbackAsync(CreateFeedbackRequest request)
        {
            var student = await _userRepository.GetByIdAsync(request.StudentId);
            if (student == null)
                throw new ArgumentException($"Student with ID {request.StudentId} not found.");
            if (student.Role != UserRole.Student)
                throw new ArgumentException($"User with ID {request.StudentId} is not a student.");
            // Validate tutor exists
            var tutor = await _userRepository.GetByIdAsync(request.TutorId);
            if (tutor == null)
                throw new ArgumentException($"Tutor with ID {request.TutorId} not found.");
            if (tutor.Role != UserRole.Tutor)
                throw new ArgumentException($"User with ID {request.TutorId} is not a tutor.");
            var feedback = new Feedback
            {
                Rating = request.Rating,
                Description = request.Description,
                StudentId = request.StudentId,
                TutorId = request.TutorId
            };

            var createdFeedback = await _feedbackRepository.CreateAsync(feedback);

            // Retrieve the created feedback with navigation properties
            var feedbackWithDetails = await _feedbackRepository.GetByIdAsync(createdFeedback.Id);
            return MapToResponseDTO(feedbackWithDetails!);
        }

        public async Task<FeedbackResponse?> UpdateFeedbackAsync(int id, UpdateFeedbackRequest request)
        {
            var existingFeedback = await _feedbackRepository.GetByIdAsync(id);
            if (existingFeedback == null)
                throw new ArgumentException($"Feedback with ID {existingFeedback.Id} not found."); ;

            existingFeedback.Rating = request.Rating;
            existingFeedback.Description = request.Description;

            var updatedFeedback = await _feedbackRepository.UpdateAsync(existingFeedback);
            return MapToResponseDTO(updatedFeedback);
        }

        public async Task<bool> DeleteFeedbackAsync(int id)
        {
            return await _feedbackRepository.DeleteAsync(id);
        }

        public async Task<double> GetAverageRatingByTutorIdAsync(int tutorId)
        {
            var tutor = await _userRepository.GetByIdAsync(tutorId);
            if (tutor == null)
                throw new ArgumentException($"Tutor with ID {tutorId} not found.");
            if (tutor.Role != UserRole.Tutor)
               throw new ArgumentException($"User with ID {tutor.Id} is not a tutor.");
            return await _feedbackRepository.GetAverageRatingByTutorIdAsync(tutorId);
        }

        private static FeedbackResponse MapToResponseDTO(Feedback feedback)
        {
            return new FeedbackResponse
            {
                Id = feedback.Id,
                Rating = feedback.Rating,
                Description = feedback.Description,
                CreatedAt = feedback.CreatedAt,
                //StudentId = feedback.StudentId,
                StudentName = feedback.Student?.Fullname ?? "Unknown",
                //TutorId = feedback.TutorId,
                TutorName = feedback.Tutor?.Fullname ?? "Unknown"
            };
        }
    }
}

