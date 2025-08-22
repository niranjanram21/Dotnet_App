using CsvHelper;
using System.Globalization;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Seed
{
	public class Seeder
	{
		public static void SeedData(IServiceProvider serviceProvider)
		{
			var context = serviceProvider.GetRequiredService<EmployeeDbContext>();
			if (context.Employees.Any()) return;
			using var reader = new StreamReader("employee.csv");
			using var csv = new CsvReader(reader, CultureInfo.InvariantCulture);
			var employees = csv.GetRecords<Employee>();

			var uniqueEmployees = new List<Employee>();
			var seenIds = new HashSet<string>();

			foreach (var emp in employees)
			{
				if (!string.IsNullOrWhiteSpace(emp.EmployeeId) && seenIds.Add(emp.EmployeeId))
				{
					uniqueEmployees.Add(emp);
				}
			}

			// Save only unique EmployeeIds
			context.Employees.AddRange(uniqueEmployees);
			context.SaveChanges();

			context.Employees.AddRange(employees);
			context.SaveChanges();
		}
	}
}
