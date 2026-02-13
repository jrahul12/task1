export interface Istd {
    name: string;
    email: string;
    city: string;
    class: string;
    stdId: string
}


export interface IMovie {
    movieId: string;
    movieName: string;
    movieDescription: string;
    movieImgUrl: string;
    movieRating: number;
}


export interface Iblog {
    title: string
    body: string
    blogId: string
}

export interface IDonation {
    id: string;
    name: string;
    email: string;
    phone: string;
    amount: number;
}


export interface Icar {
    id: string;     
    title: string;
    price: number;
    year: string;
    img: string;
}
