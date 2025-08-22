using CsvHelper.Configuration.Attributes;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
	public class Employee
	{
		[NotMapped]
		public int Id { get; set; }


		[Key]
		public required string EmployeeId { get; set; }

		[Name("Full Name")]
		public required string FullName { get; set; }

		[Name("Job Title")]
		public required string JobTitle { get; set; }

		[Name("Department")]
		public required string Department { get; set; }

		[Name("Business Unit")]
		public required string BusinessUnit { get; set; }

		[Name("Gender")]
		public required string Gender { get; set; }

		[Name("Ethnicity")]
		public required string Ethnicity { get; set; }

		[Name("Age")]
		public int? Age { get; set; }

		[Name("Hire Date")]
		public required string HireDate { get; set; }

		[Name("Annual Salary")]
		public required string AnnualSalary { get; set; }

		[Name("Bonus %")]
		public string? Bonus { get; set; }

		[Name("Country")]
		public required string Country { get; set; }

		[Name("City")]
		public required string City { get; set; }

		[Name("Exit Date")]
		public string? ExitDate { get; set; } 
	}
}

