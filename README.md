
# Clean Architecture Assessment — Skeleton Project

This is an **empty NestJS project** designed for senior/lead candidates.

All folders and files exist, but **everything inside is intentionally empty**  
so the candidate must:

- Create entities  
- Build Value Objects  
- Define repository methods  
- Implement use cases  
- Implement REST controllers, DTOs, and mappers  
- Wire everything inside NestJS modules  

## Requirements

Implement a Product module with:

- uuid  
- name  
- price  
- stock  
- status ("ACTIVE" | "INACTIVE")  

### Business rules:

- price >= 0  
- stock >= 0  
- stock === 0 → status = INACTIVE  
- stock > 0 → status = ACTIVE  

### Endpoints to implement:

- POST /products  
- PATCH /products/:uuid  
- GET /products  
