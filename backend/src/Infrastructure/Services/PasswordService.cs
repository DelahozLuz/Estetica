using System.Text.RegularExpressions;
using Domain.Interfaces;

namespace Infrastructure.Services;

public class PasswordService : IPasswordService
{
    private readonly LaravelPasswordService? _laravelService;

    public PasswordService(string? appKey = null)
    {
        if (!string.IsNullOrEmpty(appKey))
        {
            _laravelService = new LaravelPasswordService(appKey);
        }
    }

    public string HashPassword(string password)
    {
        return BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12);
    }

    public bool VerifyPassword(string password, string hash)
    {
        if (string.IsNullOrEmpty(hash))
            return false;

        if (Regex.IsMatch(hash, @"^\$2[ayb]\$.{56}$"))
        {
            string normalizedHash = hash;
            if (hash.StartsWith("$2y$"))
            {
                normalizedHash = "$2a$" + hash.Substring(4);
            }
            return BCrypt.Net.BCrypt.Verify(password, normalizedHash);
        }

        if (_laravelService != null && hash.Contains(':'))
        {
            return _laravelService.Verify(password, hash);
        }

        return BCrypt.Net.BCrypt.Verify(password, hash);
    }
}