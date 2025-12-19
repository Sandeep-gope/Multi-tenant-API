import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { IssuesService } from './issues.service';
import { UserContextGuard } from '../common/user-context.guard';
import { UserContext } from '../common/user-context.interface';

@Controller('issues')
@UseGuards(UserContextGuard)
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  @Post()
  create(@Body() body: { title: string; description?: string }, @Req() req) {
    const user: UserContext = req.user;
    return this.issuesService.create(body, user);
  }

  @Get()
  findAll(@Req() req) {
    const user: UserContext = req.user;
    return this.issuesService.findAll(user);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req) {
    const user: UserContext = req.user;
    return this.issuesService.findOne(id, user);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: { title?: string; description?: string; status?: string; assigneeId?: string }, @Req() req) {
    const user: UserContext = req.user;
    return this.issuesService.update(id, body, user);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @Req() req) {
    const user: UserContext = req.user;
    return this.issuesService.delete(id, user);
  }
}
