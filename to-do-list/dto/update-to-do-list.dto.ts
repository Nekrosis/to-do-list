import { IsString, IsNotEmpty, MaxLength, IsBoolean } from 'class-validator';

export class UpdateToDoListDto {
  @IsString({ message: 'Поле text должно быть строкой.' })
  @IsNotEmpty({ message: 'Поле text не может быть пустым.' })
  @MaxLength(255, { message: 'Длина текста не может превышать 255 символов.' })
  text: string;
  @IsBoolean({
    message: 'Поле completed должно быть булевым значением (true/false).',
  })
  @IsNotEmpty({ message: 'Поле text не может быть пустым.' })
  completed: boolean;
}
