using System.Security.Claims;
using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Models;
using demoAPITutor.Repositories;

namespace demoAPITutor.Services
{
    public class PostService : IPostService
    {
        private readonly IPostRepository _postRepository;
        private readonly IHttpContextAccessor httpContextAccessor;
        public PostService(IPostRepository postRepository, IHttpContextAccessor httpContextAccessor)
        {
            _postRepository = postRepository;
            this.httpContextAccessor = httpContextAccessor;
        }
        public async Task<int> GetUserIdFromTokenAsync()
        {
            var userIdClaim = httpContextAccessor.HttpContext?.User?.FindFirst(ClaimTypes.NameIdentifier);
            return userIdClaim != null ? int.Parse(userIdClaim.Value) : 0;
        }
        public async Task<string> GetRoleFromTokenAsync()
        {
            var roleClaim = httpContextAccessor.HttpContext?.User?.FindFirst(ClaimTypes.Role);
            return roleClaim != null ? roleClaim.Value : string.Empty;
        }
        public async Task CreatePost(CreatePostRequest postDto)
        {
            var userId = await GetUserIdFromTokenAsync();
            var post = new Post
            {
                Title = postDto.Title,
                Content = postDto.Content,
                UserId = userId,
                Address = postDto.Address,
                Price = postDto.Price,
                SubjectId = postDto.SubjectId,
                GradeId = postDto.GradeId,
                CreatedAt = DateTime.UtcNow,
                PostStatus = Enums.PostStatus.Active

            };
            await _postRepository.AddAsync(post);

        }

        public async Task UpdatePost(int id, UpdatePostDTO request)
        {
            var userId = await GetUserIdFromTokenAsync();
            var post = await _postRepository.GetByIdAsync(id);

            if (post == null || post.UserId != userId)
                throw new UnauthorizedAccessException("Not allowed to update this post");

            // Cập nhật dữ liệu
            post.UserId = userId;
            post.Title = request.Title; // (hoặc lấy từ DTO request)
            post.Content = request.Content;
            post.Address = request.Address;
            post.Price = request.Price;
            post.SubjectId = request.SubjectId;
            post.GradeId = request.GradeId;
            post.PostStatus = request.PostStatus;
            post.CreatedAt = DateTime.Now;

            await _postRepository.UpdateAsync(post);
        }
        public async Task DeletePost(int postId)
        {
            await _postRepository.DeleteAsync(postId);
        }

        public async Task<PostResponse> GetPostById(int postId)
        {
            var post = await _postRepository.GetByIdAsync(postId);
            if (post == null)
            {
                return null;
            }
            return new PostResponse
            {
                Id = post.Id,
                UserName = post.User?.Fullname,
                SubjectName = post.Subject?.Name,
                Title = post.Title,
                Content = post.Content,
                Price = post.Price,
                Address = post.Address,
                Grade = post.Grade?.Name,
                CreatedAt = post.CreatedAt,
                PostStatus = post.PostStatus.ToString(),
            };

        }

        public async Task<List<PostResponse>> GetAllPost()
        {
            var posts = await _postRepository.GetAllAsync();
            return posts.Select(post => new PostResponse
            {
                Id = post.Id,
                UserName = post.User?.Fullname,
                SubjectName = post.Subject?.Name,
                Title = post.Title,
                Content = post.Content,
                Price = post.Price,
                Address = post.Address,
                Grade = post.Grade?.Name,
                CreatedAt = post.CreatedAt,
                PostStatus = post.PostStatus.ToString()
            }).ToList();
        }

        public async Task ChangeStatus(int id, DisableStatusDTO dto)
        { 
            var post = await _postRepository.GetByIdAsync(id);
            if (post == null)
            {
                throw new Exception("Post not found");
            }
            if (dto.PostStatus == Enums.PostStatus.Inactive)
            {
                post.PostStatus = Enums.PostStatus.Inactive;
            }
            await _postRepository.UpdateAsync(post);
        }
        public async Task DisableStatus(int id)
        {
            var post = await _postRepository.GetByIdAsync(id);
            if (post == null)
            {
                throw new Exception("Post not found");
            }
            if (post.PostStatus == Enums.PostStatus.Inactive)
                throw new Exception("Post is already disabled");
            post.PostStatus = Enums.PostStatus.Inactive;
            await _postRepository.UpdateAsync(post);
        }
        public async Task<List<PostResponse>> GetAllPostByToken()
        {
            var userId = await GetUserIdFromTokenAsync();
            var posts = await _postRepository.GetAllAsync();
            return posts.Where(post => post.UserId == userId).Select(post => new PostResponse
            {
                Id = post.Id,
                UserName = post.User?.Fullname,
                SubjectName = post.Subject?.Name,
                Title = post.Title,
                Content = post.Content,
                Price = post.Price,
                Address = post.Address,
                Grade = post.Grade?.Name,
                CreatedAt = post.CreatedAt,
                PostStatus = post.PostStatus.ToString()
            }).ToList();

        }
        public async Task<List<PostResponse>> GetAllPostByRole()
        {
            var userRole = await GetRoleFromTokenAsync(); 
            List<Post> posts;

            if (userRole == Enums.UserRole.Student.ToString())
            {
                posts = await _postRepository.GetAllPostByTutor();
            }
            else
            {
                posts = await _postRepository.GetAllPostByStudent();
            }

            return posts.Select(post => new PostResponse
            {
                Id = post.Id,
                UserName = post.User?.Fullname,
                SubjectName = post.Subject?.Name,
                Title = post.Title,
                Content = post.Content,
                Price = post.Price,
                Address = post.Address,
                Grade = post.Grade?.Name,
                CreatedAt = post.CreatedAt,
                PostStatus = post.PostStatus.ToString()
            }).ToList();
        }

        public async Task<List<PostResponse>> SearchPostsAsync(PostSearchRequest request)
        {
            var role = await GetRoleFromTokenAsync();
            var posts = await _postRepository.SearchPostsAsync(request, role);
            return posts.Select(post => new PostResponse
            {
                Id = post.Id,
                UserName = post.User?.Fullname,
                SubjectName = post.Subject?.Name,
                Title = post.Title,
                Content = post.Content,
                Price = post.Price,
                Address = post.Address,
                Grade = post.Grade?.Name,
                CreatedAt = post.CreatedAt,
                PostStatus = post.PostStatus.ToString()
            }).ToList();
        }

        public Task<List<PostResponse>> SearchPostsAsync(string searchTerm)
        {
            throw new NotImplementedException();
        }
    }
}
