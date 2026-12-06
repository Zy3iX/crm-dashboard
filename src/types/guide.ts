type GuideType = personBasicInfo & {
  experience: number;
  rating: number;
  photos: object[];
  languages: object[];
};

// photos: object[];
//    Expected data format - photos = [{title: string, url: string, photoPosition: number}]
//    For example {
//     title: "Almaty's Big Lake",
//     url: 'https://url.com/:guide/:photoId',
//     photoPosition: 1
// }
// languages: object[];
//    Expected data format - languages = [{language: string, skill: string}]
//    For example {
//     language: 'English',
//     skill: 'Fluent'
// }
