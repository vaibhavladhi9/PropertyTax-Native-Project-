using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend
{
    public class AppDbContext : DbContext
    {
        

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        public DbSet<PropertyTax> PropertyTax { get; set; }
        public DbSet<TransMast> TransMast { get; set; }
        public DbSet<BillTransaction> BillTransaction { get; set; }
    
}
}
