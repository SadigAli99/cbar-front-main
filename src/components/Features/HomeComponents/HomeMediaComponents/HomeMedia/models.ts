import { PhotoItemInterface } from '../HomePhotosComponents/HomePhotoCard/models';
import { VideoItemInterface } from '../HomeVideosComponents/HomeVideoCard/models';

export interface HomeMediaInterface {
  photosData: PhotoItemInterface[];
  videosData: VideoItemInterface[];
}
export type HomeMediaTab = 'photo' | 'video';
