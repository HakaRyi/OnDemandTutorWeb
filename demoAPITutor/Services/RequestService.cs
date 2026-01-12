using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Models;
using demoAPITutor.Repositories;

namespace demoAPITutor.Services
{
    public class RequestService : IRequestService
    {
        private readonly IRequestRepository requestRepository;
        private readonly IPostService postService;
        private readonly IPostRepository postRepository;
        public RequestService(IRequestRepository requestRepository, IPostRepository postRepository, IPostService postService)
        {
            this.requestRepository = requestRepository;
            this.postRepository = postRepository;
            this.postService = postService;
        }

        public async Task CreateRequestAsync(CreateRequestDTO requestDto, int postId)
        {
            var senderId = await postService.GetUserIdFromTokenAsync();
            var post = await postRepository.GetByIdAsync(postId);
            if (post == null)
            {
                throw new Exception("Post not found");
            }
            if (post.PostStatus == Enums.PostStatus.Inactive)
            {
                throw new Exception("Cannot send request for an inactive post");
            }
            var existingRequest = await requestRepository.GetBySenderIdAsync(senderId);
            if (existingRequest.Any(r => r.PostId == postId && r.RequestStatus == Enums.RequestStatus.Pending))
            {
                throw new Exception("You have already sent a request for this post");
            }
            if (post.UserId == senderId) //kt xem th gui request co phai la thang create bai post ko
            {
                throw new Exception("You cannot send a request to your own post.");
            }
            var request = new Request
            {
                StudentId = senderId,
                PostId = post.Id,
                Description = requestDto.Description,
                ReceiverId = post.UserId,
                CreatedAt = DateTime.UtcNow,
                RequestStatus = Enums.RequestStatus.Pending
            };
            await requestRepository.AddAsync(request);
        }

        public async Task DeleteRequestAsync(int id)
        {
            var request = await requestRepository.GetByIdAsync(id);
            if (request.RequestStatus == Enums.RequestStatus.Accepted || request.RequestStatus == Enums.RequestStatus.Rejected)
            {
                throw new Exception("Cannot delete a request that has already been handled");
            }
            await requestRepository.DeleteAsync(id);

        }

        public async Task<List<RequestResponse>> GetAllRequest()
        {
            var requests = await requestRepository.GetAllAsync();
            return requests.Select(r => new RequestResponse
            {
                Id = r.Id,
                SenderName = r.Student.Fullname,
                PostId = r.PostId,
                Description = r.Description,
                ReceiverName = r.Receiver.Fullname,
                CreatedAt = r.CreatedAt,
                RequestStatus = r.RequestStatus.ToString()
            }).ToList();
        }
        public async Task<List<RequestResponse>> GetMyRequest()
        {
            var userId = await postService.GetUserIdFromTokenAsync();
            var requests = await requestRepository.GetBySenderIdAsync(userId);
            return requests.Select(r => new RequestResponse
            {
                Id = r.Id,
                SenderName = r.Student.Fullname,
                PostId = r.PostId,
                Description = r.Description,
                ReceiverName = r.Receiver.Fullname,
                CreatedAt = r.CreatedAt,
                RequestStatus = r.RequestStatus.ToString()
            }).ToList();
        }
        public async Task<List<RequestResponse>> GetRequestByPostIdAsync(int postId)
        {
            var requests = await requestRepository.GetByPostIdAsync(postId);
            return requests.Select(r => new RequestResponse
            {
                Id = r.Id,
                SenderName = r.Student.Fullname,
                SenderAvt = r.Student.AvatarUrl,
                PostId = r.PostId,
                Description = r.Description,
                ReceiverName = r.Receiver.Fullname,
                CreatedAt = r.CreatedAt,
                RequestStatus = r.RequestStatus.ToString()
            }).ToList();
        }
        public async Task<RequestResponse> GetRequestByIdAsync(int id)
        {
            var request = await requestRepository.GetByIdAsync(id);
            return new RequestResponse
            {
                Id = request.Id,
                SenderName = request.Student.Fullname,
                PostId = request.PostId,
                Description = request.Description,
                ReceiverName = request.Receiver.Fullname,
                CreatedAt = request.CreatedAt,
                RequestStatus = request.RequestStatus.ToString()
            };
        }
        public async Task HandleRequest(HandleRequestDTO dto, int id)
        {
            var request = await requestRepository.GetByIdAsync(id);
            if (request == null)
            {
                throw new Exception("Request not found");
            }
            if (dto.RequestStatus == Enums.RequestStatus.Accepted)
            {
                request.RequestStatus = Enums.RequestStatus.Accepted;
            }
            else if (dto.RequestStatus == Enums.RequestStatus.Rejected)
            {
                request.RequestStatus = Enums.RequestStatus.Rejected;
            }
            else
            {
                throw new Exception("Invalid request status");
            }
            await requestRepository.UpdateAsync(request);

        }
    }
}
