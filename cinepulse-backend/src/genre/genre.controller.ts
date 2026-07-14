import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { GenreService } from './genre.service';
import { createGenreDto, updateGenreDto } from 'src/dto/genre.dto';

@Controller('genres')
export class GenreController {
    constructor(private readonly genreService: GenreService){}

    @Get()
    async getAllGenres(){
        const genres = this.genreService.getAll(); 
        return genres;
    }

    @Get('id')
    async getGenreById(@Param('id') id: number){
        return this.genreService.getGenreById(id)
    }

    @Post()
    async createGenre(@Body() dto: createGenreDto){
        const genre = this.genreService.createGenre(dto)
        return genre
    }

    @Put()
    async updateGenre(@Param('id')id: number,dto: updateGenreDto ){
        return this.genreService.updateGenre(id, dto)
    }

    @Delete()
    async deleteGenre(@Param('id') id: number){
        return this.genreService.deleteGenre(id)
    }


}
