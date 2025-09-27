take the next steps ur taking while following the bible.md file but also using context7 mcp to check the latest update

# E-Learning Platform Technical Bible

## Core Principles

1. **Type Safety First**: Every component, function, and API route must be fully typed with TypeScript
2. **Security by Design**: RBAC must be enforced at every level - API, database, and UI
3. **Performance Critical**: Implement efficient caching and lazy loading strategies
4. **Mobile First**: All UI components must be designed for mobile devices first
5. **Scalability**: Architecture must support future growth in users and features

## Technical Architecture

### Frontend Architecture

1. **Framework Selection**
   - Next.js 13+ with App Router
   - React Server Components for improved performance
   - TypeScript for type safety
   - Tailwind CSS for styling
   - Shadcn UI for component library

2. **State Management Hierarchy**
   - Server State: React Query
   - Global UI State: Context API
   - Form State: React Hook Form + Zod
   - Cache Strategy: SWR with stale-while-revalidate

3. **Authentication Flow**
   - NextAuth.js with JWT strategy
   - Persistent sessions with secure HTTP-only cookies
   - Role-based middleware protection
   - Refresh token rotation

### Backend Architecture

1. **API Design**
   - RESTful principles for CRUD operations
   - GraphQL consideration for complex data queries
   - Rate limiting on all endpoints
   - API versioning strategy

2. **Database Architecture**
   - PostgreSQL with Prisma ORM
   - Database sharding preparation
   - Read replicas for scaling
   - Backup and recovery strategy

3. **File Storage**
   - AWS S3 for file storage
   - CloudFront for CDN
   - Mux for video processing
   - Local development alternatives

## Detailed Component Structure

### Core Components

1. **Authentication Components**
   - SignIn
   - SignUp
   - PasswordReset
   - EmailVerification
   - TwoFactorAuth

2. **Layout Components**
   - DashboardLayout
   - CourseLayout
   - AdminLayout
   - TeacherLayout
   - StudentLayout

3. **Course Components**
   - CourseCard
   - CourseGrid
   - CourseSidebar
   - ModuleAccordion
   - LessonPlayer

4. **Admin Components**
   - UserManagement
   - CourseManagement
   - AnalyticsDashboard
   - SystemSettings

### Database Schema Design

1. **Users & Authentication**
   ```
   Users
   ├── id (UUID)
   ├── email (unique)
   ├── password (hashed)
   ├── role (enum)
   ├── profile
   └── settings
   ```

2. **Course Structure**
   ```
   Courses
   ├── Modules
   │   ├── Lessons
   │   │   ├── Content
   │   │   └── Attachments
   │   └── Progress
   └── Enrollments
   ```

3. **Analytics & Tracking**
   ```
   Analytics
   ├── UserActivity
   ├── CourseProgress
   ├── QuizResults
   └── SystemMetrics
   ```

## Role-Based Access Control (RBAC)

### Admin Role
- **Access Level**: Full System Access
- **Capabilities**:
  - User Management
  - Course Management
  - System Configuration
  - Analytics Dashboard
  - Role Assignment
  - Content Moderation

### Teacher Role
- **Access Level**: Course Management
- **Capabilities**:
  - Create/Edit Courses
  - Student Management
  - Content Upload
  - Analytics View
  - Grade Management
  - Discussion Moderation

### Student Role
- **Access Level**: Course Access
- **Capabilities**:
  - Course Enrollment
  - Content Viewing
  - Progress Tracking
  - Quiz Taking
  - Assignment Submission

## Security Measures

1. **Authentication Security**
   - Password hashing with bcrypt
   - JWT with short expiry
   - Refresh token rotation
   - Rate limiting on auth endpoints

2. **Data Security**
   - Input validation
   - SQL injection prevention
   - XSS protection
   - CSRF tokens

3. **File Security**
   - Virus scanning
   - File type validation
   - Secure URL generation
   - Access control on files

## Performance Optimization

1. **Frontend Performance**
   - Image optimization
   - Code splitting
   - Route prefetching
   - Component lazy loading

2. **Backend Performance**
   - Query optimization
   - Caching strategy
   - Background job processing
   - Database indexing

3. **Content Delivery**
   - CDN implementation
   - Asset compression
   - Browser caching
   - Service Worker strategy

## Testing Strategy

1. **Unit Testing**
   - Component testing
   - Utility function testing
   - API route testing
   - Database query testing

2. **Integration Testing**
   - API integration tests
   - Authentication flow
   - User journey testing
   - Payment processing

3. **E2E Testing**
   - Critical path testing
   - Cross-browser testing
   - Mobile responsiveness
   - Performance testing

## Monitoring & Analytics

1. **Error Tracking**
   - Sentry integration
   - Error reporting
   - User feedback collection
   - Debug logging

2. **Performance Monitoring**
   - Core Web Vitals
   - API response times
   - Database performance
   - Resource utilization

3. **User Analytics**
   - Learning patterns
   - Content engagement
   - Drop-off points
   - Feature usage

## Deployment Strategy

1. **Environment Setup**
   - Development
   - Staging
   - Production
   - Testing

2. **CI/CD Pipeline**
   - Automated testing
   - Build optimization
   - Deployment automation
   - Rollback procedures

3. **Infrastructure**
   - Container orchestration
   - Load balancing
   - Auto-scaling
   - Backup systems

## Development Guidelines

1. **Code Style**
   - ESLint configuration
   - Prettier setup
   - Git commit conventions
   - Documentation standards

2. **Review Process**
   - Code review checklist
   - Performance review
   - Security review
   - Accessibility review

3. **Version Control**
   - Branch strategy
   - Release process
   - Hotfix procedure
   - Version tagging

## Scalability Considerations

1. **Technical Scalability**
   - Horizontal scaling
   - Vertical scaling
   - Database sharding
   - Caching layers

2. **Feature Scalability**
   - Plugin architecture
   - Feature flags
   - A/B testing
   - Beta testing

3. **Business Scalability**
   - Multi-tenancy
   - White-labeling
   - API access
   - Integration capabilities

## Maintenance Protocol

1. **Regular Maintenance**
   - Security updates
   - Dependency updates
   - Database maintenance
   - Performance optimization

2. **Emergency Procedures**
   - Incident response
   - Data recovery
   - System rollback
   - User communication

3. **Documentation**
   - API documentation
   - System architecture
   - User guides
   - Training materials

This technical bible serves as the foundational document for all development decisions and must be followed strictly to maintain consistency and quality throughout the project lifecycle.