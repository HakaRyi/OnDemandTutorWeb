
using demoAPITutor.Data;
using demoAPITutor.Models;
using Microsoft.EntityFrameworkCore;

namespace demoAPITutor.Repositories
{
    public class ProfileRepository : IProfileRepository
    {
        private readonly ApplicationDbContext context;
        public ProfileRepository(ApplicationDbContext context)
        {
            this.context = context;
        }
        public async Task AddAsync(TutorProfile entity)
        {
            context.TutorProfiles.AddAsync(entity);
            await context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            context.TutorProfiles.Remove(context.TutorProfiles.Find(id));
            await context.SaveChangesAsync();
        }

        public async Task<IEnumerable<TutorProfile>> GetAllAsync()
        {
            return await context.TutorProfiles
                 .Include(p => p.Tutor)
                 .ToListAsync();
        }

        public async Task<TutorProfile> GetByIdAsync(int id)
        {
            var profile = await context.TutorProfiles
                .Include(p => p.Tutor)
                .Include(p => p.Certificates)
                .FirstOrDefaultAsync(p => p.Id == id);
            return profile;
        }

        public async Task<TutorProfile> GetByTutorIdAsync(int userID)
        {
            var profile = await context.TutorProfiles
                .Include(p => p.Tutor)
                .FirstOrDefaultAsync(p => p.TutorId == userID);
            return profile;
        }

        public async Task UpdateAsync(TutorProfile entity)
        {
            context.TutorProfiles.Update(entity);
            await context.SaveChangesAsync();
        }

        public async Task AddCertificate(TutorProfile entity)
        {
            context.TutorProfiles.Update(entity);
            await context.SaveChangesAsync();
        }

        public async Task<List<Certificate>> GetCertificateByUser(int userId)
        {
            var profile = await context.TutorProfiles
                            .Include(p => p.Tutor)
                            .FirstOrDefaultAsync(p => p.TutorId == userId);
            var result = profile.Certificates.ToList();
            return result;
        }
    }
}
