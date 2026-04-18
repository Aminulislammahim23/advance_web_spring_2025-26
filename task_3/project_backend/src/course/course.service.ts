import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseService {

    getAllCouses(){
        return { message: 'All courses fetched successfully', data: [] };
    }

    getCourseById(id: string){
        return { message: 'Couse fetched successfully', id };
    }

    createCourse(name: string, code: string){
        return { message: 'Course created successfully', data:{name, code}  };
    }
}
