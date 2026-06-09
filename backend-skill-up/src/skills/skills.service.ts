import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Skill } from './entities/skill.entity';
import { CreateSkillDto } from './dto/create-skill.dto';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private readonly skillsRepository: Repository<Skill>,
  ) {}

  async create(userId: number, dto: CreateSkillDto): Promise<Skill> {
    const skill = this.skillsRepository.create({
      ...dto,
      userId,
    });
    return this.skillsRepository.save(skill);
  }

  async findByUserId(userId: number): Promise<Skill[]> {
    return this.skillsRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async delete(skillId: number, userId: number): Promise<{ message: string }> {
    const skill = await this.skillsRepository.findOne({
      where: { id: skillId },
    });

    if (!skill) {
      throw new NotFoundException('Skill not found');
    }

    if (skill.userId !== userId) {
      throw new ForbiddenException(
        'You are not allowed to delete this skill',
      );
    }

    await this.skillsRepository.remove(skill);

    return { message: 'Skill berhasil dihapus' };
  }
}
