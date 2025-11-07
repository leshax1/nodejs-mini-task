# AI Tools Usage Notes

This project was built with assistance from AI tools (Cursor/Claude).

## AI-Assisted Development

### Tools Used
- **Cursor** - Primary IDE with AI assistance
- **Claude** - Code generation and architecture decisions

### Areas Where AI Was Used

1. **Project Structure Setup**
   - Initial NestJS project scaffolding
   - Docker Compose configuration
   - TypeORM setup and configuration

2. **Code Generation**
   - Entity definitions with proper decorators
   - DTOs with validation decorators
   - Service layer implementation
   - Controller endpoints
   - Database migrations

3. **Best Practices**
   - Following NestJS module structure
   - Proper separation of concerns
   - Input validation patterns
   - Error handling approaches

### Human Review & Adjustments

All AI-generated code was reviewed and adjusted for:
- Correctness of business logic
- Performance optimizations (bulk inserts, query optimization)
- Proper error handling
- Code style consistency
- Test coverage

### Key Decisions Made

1. **TypeORM over Prisma** - Chosen for better NestJS integration
2. **UUID primary keys** - For better distributed system compatibility
3. **Bulk insert seeding** - For performance with large datasets
4. **Query builder for aggregation** - For better type safety and performance
5. **Indexes on sortable columns** - For query performance

