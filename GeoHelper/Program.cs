using System;
using System.Text.Json;
using System.Threading.Tasks;

class Program
{
    static async Task<int> Main()
    {
        try
        {
            var access = await Windows.Devices.Geolocation.Geolocator.RequestAccessAsync();
            if (access != Windows.Devices.Geolocation.GeolocationAccessStatus.Allowed)
            {
                Console.Error.WriteLine("ACCESS_DENIED");
                return 2;
            }

            var geolocator = new Windows.Devices.Geolocation.Geolocator { DesiredAccuracyInMeters = 30 };
            var pos = await geolocator.GetGeopositionAsync();

            var coord = pos.Coordinate;
            var payload = new
            {
                lat = coord.Point.Position.Latitude,
                lon = coord.Point.Position.Longitude,
                acc = coord.Accuracy,
                source = coord.PositionSource.ToString(),
                ts = coord.Timestamp.ToUniversalTime()
            };

            Console.WriteLine(JsonSerializer.Serialize(payload));
            return 0;
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine(ex.Message);
            return 1;
        }
    }
}
