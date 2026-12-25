import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.interface';

export interface CreateCommunityDto {
  name: string;
  description?: string;
  type: 'public' | 'private';
}

@Injectable()
export class CommunitiesService {
    private communities: Community[] = [
        {
            id: '1',
            name: 'Dadaab Developers',
            description: 'A community for developers in Dadaab.',
            type: 'public',
            createdAt: new Date(),
        },
        {
            id: '2',
            name: 'Dadaab Tech Hub',
            description: 'A community for tech learners and innovators.',
            type: 'public',
            createdAt: new Date(),
        },
    
    ];

    findAll(search?: string): Community[] {
        if (!search) {
            return this.communities;
        }
        const query = search.toLowerCase();
        return this.communities.filter(community => community.name.toLowerCase().includes(query));
    }
    findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" not found`);
    }
    return community;
  }

    create(createCommunityDto: CreateCommunityDto): Community {
        const newCommunity: Community = {
            id: randomUUID(),
            name: createCommunityDto.name,
            description: createCommunityDto.description,
            type: createCommunityDto.type,
            createdAt: new Date(),
        };
        this.communities.push(newCommunity);
        return newCommunity;
    }
}
