import { PartialType } from '@nestjs/mapped-types';
import { CreateCollectionDto } from './create-collections.dto';

export class UpdateCollectionDto extends PartialType(CreateCollectionDto) { }
