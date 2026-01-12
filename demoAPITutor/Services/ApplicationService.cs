using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Models;
using demoAPITutor.Repositories;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Threading.Tasks;

namespace demoAPITutor.Services
{
    public class ApplicationService : IApplicationService
    {
        private readonly IApplicationRepository _applicationRepository;
        private readonly IUserRepository _userRepository;

        public ApplicationService(IApplicationRepository applicationRepository, IUserRepository userRepository)
        {
            _applicationRepository = applicationRepository;
            _userRepository = userRepository;
        }

        public async Task<IEnumerable<ApplicationResponse>> GetAllAsync()
        {
            var apps = await _applicationRepository.GetAllAsync();
            return apps.Select(a => ToResponse(a));
        }

        public async Task<ApplicationResponse?> GetByIdAsync(int id)
        {
            var app = await _applicationRepository.GetByIdAsync(id);
            return app == null ? null : ToResponse(app);
        }

        public async Task<IEnumerable<ApplicationResponse>> GetByUserIdAsync(int userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null) throw new KeyNotFoundException($"User with id {userId} not found.");
            var apps = await _applicationRepository.GetByUserIdAsync(userId);
            return apps.Select(a => ToResponse(a));
        }

        public async Task<ApplicationResponse> CreateAsync(CreateApplicationRequest request)
        {
            var user = await _userRepository.GetByIdAsync(request.UserId);
            if (user.Id == null) throw new KeyNotFoundException($"User with id {request.UserId} not found.");
            var app = new Application
            {
                UserId = request.UserId,
                Title = request.Title,
                Content = request.Content,
                CreatedAt = DateTime.UtcNow,
                Status = Status.Pending
            };
            await _applicationRepository.AddAsync(app);
            return ToResponse(app);
        }

        public async Task<bool> UpdateAsync(HandleApplicationRequest request, int id)
        {
            
            var app = await _applicationRepository.GetByIdAsync(id);
            if (app == null) throw new KeyNotFoundException($"The application with {id} not found.");
            if (!Enum.IsDefined(typeof(Status), request.Status))
            {
                throw new ValidationException($"Invalid status: {request.Status}");
            }
            app.Status = request.Status;
            await _applicationRepository.UpdateAsync(app);
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var app = await _applicationRepository.GetByIdAsync(id);
            if (app == null) throw new KeyNotFoundException($"The application with {id} not found.");
            await _applicationRepository.DeleteAsync(id);
            return true;
        }

        private static ApplicationResponse ToResponse(Application app) => new ApplicationResponse
        {
            Id = app.Id,
            UserId = app.UserId,
            FullName = app.User.Fullname,
            Title = app.Title,
            Content = app.Content,
            CreatedAt = app.CreatedAt,
            Status = app.Status.ToString()
        };


    }
}