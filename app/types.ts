export interface Cabin {
  id: string;
  name: string;
  description:string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  image: string;
}

export interface Guest {
  id:string;
  fullName: string;
  nationalID: string;
  email: string;
  countryFlag: string;
}
