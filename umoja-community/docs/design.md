# Umoja Community Design Doc

## User Stories

1. As a member, I want to browse all communities so I can find groups to join.
2. As a member, I want to search communities by name so I can quickly find a specific group.
3. As a member, I want to view a community's details so I know what it is about before joining.
4. As a member, I want to create a new community so I can start a group around a shared topic.
5. As a community member, I want to create posts so I can share updates and start discussions.
6. As a community moderator, I want to remove posts and handle reports so the community stays safe.
7. As a community admin, I want to edit community details and manage members so the group stays organized.

## Roles

| Level | Role | Can do |
| --- | --- | --- |
| Platform | `member` | Use the platform, join communities, edit their own profile |
| Platform | `admin` | Everything, including managing any community or user |
| Community | `member` | See and take part in that community |
| Community | `moderator` | Remove posts and handle reports in that community |
| Community | `admin` | Edit that community and manage its members |

## Entities

### User
- `id`: string (UUID)
- `name`: string
- `email`: string (unique)
- `passwordHash`: string
- `platformRole`: `member` | `admin`
- `createdAt`: Date

### Community
- `id`: string (UUID)
- `name`: string
- `description`: string
- `type`: string (e.g., `public`, `private`)
- `createdAt`: Date

### Membership
- `id`: string (UUID)
- `userId`: string (references `User.id`)
- `communityId`: string (references `Community.id`)
- `role`: `member` | `moderator` | `admin`
- `joinedAt`: Date

### Post
- `id`: string (UUID)
- `communityId`: string (references `Community.id`)
- `authorId`: string (references `User.id`)
- `title`: string
- `content`: string
- `createdAt`: Date

### Report
- `id`: string (UUID)
- `postId`: string (references `Post.id`)
- `reporterId`: string (references `User.id`)
- `reason`: string
- `status`: `open` | `resolved` | `dismissed`
- `createdAt`: Date

## API

Base path: `/api`

| Method | Endpoint | Query / Body | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/communities` | `?search=string` (optional) | Returns all communities, or filters by name if `search` is provided |
| `GET` | `/api/communities/:id` | None | Returns one community by ID, or `404` if not found |
| `POST` | `/api/communities` | `{ name, description, type }` | Creates and returns a new community (`201`) |
