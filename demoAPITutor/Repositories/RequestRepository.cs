using demoAPITutor.Data;
using demoAPITutor.Models;
using Microsoft.EntityFrameworkCore;

namespace demoAPITutor.Repositories
{
    public class RequestRepository : IRequestRepository
    {
        private readonly ApplicationDbContext context;
        public RequestRepository(ApplicationDbContext context)
        {
            this.context = context;
        }

        public async Task AddAsync(Request entity)
        {
            context.Requests.Add(entity);
            await context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var requestPost = context.Requests.Find(id);

            context.Requests.Remove(requestPost);
            await context.SaveChangesAsync();
        }


        public async Task<IEnumerable<Request>> GetAllAsync()
        {
            return context.Requests.
                Include(r => r.Student)
                .Include(r => r.Receiver)
                .Include(r => r.Post)
                .ToList();
        }

      

        public async Task<Request> GetByIdAsync(int id)
        {
            return context.Requests.Include(r => r.Student)
                .Include(r => r.Receiver)
                .Include(r => r.Post)
                .FirstOrDefault(r => r.Id == id);
        }

        public async Task<List<Request>> GetByPostIdAsync(int PostId)
        {
            return await context.Requests
                .Include(r => r.Student)
                .Include(r => r.Receiver)
                .Include(r => r.Post)
                .Where(r => r.PostId == PostId)
                .ToListAsync();
        }

        public async Task<List<Request>> GetBySenderIdAsync(int senderId)
        {
            return await context.Requests
                .Include(r => r.Student)
                .Include(r => r.Receiver)
                .Include(r => r.Post)
                .Where(r => r.StudentId == senderId)
                .ToListAsync();
        }
        public Task UpdateAsync(Request entity)
        {
            context.Requests.Update(entity);
            return context.SaveChangesAsync();
        }

    }
}
