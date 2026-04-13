using System.Security.Cryptography;
using System.Text;

namespace Infrastructure.Services;

public class LaravelPasswordService
{
    private readonly byte[] _key;

    public LaravelPasswordService(string appKey)
    {
        var base64Key = appKey.Replace("base64:", "");
        _key = Convert.FromBase64String(base64Key);
    }

    public bool Verify(string password, string encryptedPassword)
    {
        try
        {
            var parts = encryptedPassword.Split(':');
            if (parts.Length != 2)
                return false;

            var iv = Convert.FromBase64String(parts[0]);
            var encrypted = Convert.FromBase64String(parts[1]);

            var decrypted = Decrypt(encrypted, iv);
            return decrypted == password;
        }
        catch
        {
            return false;
        }
    }

    private string Decrypt(byte[] encrypted, byte[] iv)
    {
        using var aes = Aes.Create();
        aes.Mode = CipherMode.CBC;
        aes.Padding = PaddingMode.PKCS7;
        aes.Key = _key;
        aes.IV = iv;

        using var decryptor = aes.CreateDecryptor();
        var decrypted = decryptor.TransformFinalBlock(encrypted, 0, encrypted.Length);
        return Encoding.UTF8.GetString(decrypted);
    }
}