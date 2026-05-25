import { Controller, Get, Post, Delete, Param, Query, Body } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthService } from './auth.service';

@Controller('user')
export class UserController {
    constructor(
        private readonly userService: UserService,
        private readonly authService: AuthService,
    ) { }
    @Get("/:id")
    find(@Param("id") id: string) {
        return this.userService.findById(+id);
    }

    @Get()
    index(@Query() query: any) {
        return this.userService.findAll();

    }

    @Post()
    create(@Body() body: any) {
        return this.userService.create(body);
    }

    @Delete("/acc")
    delete() {
        return "test phương thức delete trong nestjss"
    }
}
