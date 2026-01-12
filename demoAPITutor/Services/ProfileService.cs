using AutoMapper;
using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Models;
using demoAPITutor.Repositories;

namespace demoAPITutor.Services
{
    public class ProfileService : IProfileService
    {
        private readonly IProfileRepository profileRepository;
        private readonly IUserRepository userRepository;
        private readonly IMapper _mapper;
        public ProfileService(IProfileRepository profileRepository, IUserRepository userRepository, IMapper mapper)
        {
            this.profileRepository = profileRepository;
            this.userRepository = userRepository;
            _mapper = mapper;
        }

        public async Task AddAsync(CreateProfileRequest entity, int id)
        {
            List<Certificate> certificates = new List<Certificate>();
            var profile = new TutorProfile
            {
                TutorId = id,
                Description = entity?.Description,
                Location = entity?.Location,
                GradeId = entity?.GradeId
            };
            await profileRepository.AddAsync(profile);
        }

        public async Task DeleteAsync(int id)
        {
            throw new NotImplementedException();
        }

        public async Task<IEnumerable<PRofileResponse>> GetAllAsync()
        {
            throw new NotImplementedException();
        }

        public async Task<PRofileResponse> GetByIdAsync(int id)
        {
            throw new NotImplementedException();
        }

        public async Task UpdateAsync(UpdateProfile profileDTO, int userid)
        {
            //update profile
            var profile = await profileRepository.GetByTutorIdAsync(userid);
            if (profile == null)
            {
                throw new KeyNotFoundException($"Profile with id {userid} not found.");
            }
            profile.Description = profileDTO.Description;
            profile.Location = profileDTO.Location;
            profile.GradeId = profileDTO.GradeId;
            await profileRepository.UpdateAsync(profile);
            //update account
            var account = await userRepository.GetByIdAsync(userid);
            if (account == null)
            {
                throw new KeyNotFoundException($"Account with id {userid} not found.");
            }
            account.Email = profileDTO.Email;
            account.PhoneNumber = profileDTO.PhoneNumber;
            account.Age = profileDTO.Age;
            account.Username = profileDTO.Username;
            account.Fullname = profileDTO.Fullname;
            account.Address = profileDTO.Address;
            account.AvatarUrl = profileDTO.AvatarUrl;
            account.Sex = profileDTO.Sex;
            account.Role = profileDTO.Role;
            await userRepository.UpdateAsync(account);

        }

        public async Task AddCertificateAsync(CertificateDTO certificate, int userid)
        {
            //update profile
            var profile = await profileRepository.GetByIdAsync(userid);
            if (profile == null)
            {
                throw new KeyNotFoundException($"Profile with id {userid} not found.");
            }
            profile.Certificates ??= new List<Certificate>();
            profile.Certificates.Add(_mapper.Map<Certificate>(certificate));
            await profileRepository.UpdateAsync(profile);
        }

        public async Task UpdateCertificateAsync(List<CertificateDTO> certificates, int userid)
        {
            //update profile
            var profile = await profileRepository.GetByTutorIdAsync(userid);
            if (profile == null)
            {
                throw new KeyNotFoundException($"Profile with id {userid} not found.");
            }

            profile.Certificates = certificates.Select(x => _mapper.Map<Certificate>(x)).ToList();
            await profileRepository.UpdateAsync(profile);
        }

        public async Task<List<CertificateDTO>> GetCertificatesAsync(int userid)
        {
            var profile = await profileRepository.GetByIdAsync(userid);
            if (profile == null)
            {
                throw new KeyNotFoundException($"Profile with id {userid} not found.");
            }
            return _mapper.Map<List<CertificateDTO>>(profile.Certificates);
        }
    }
}
