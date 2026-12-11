export interface JwtPayload {
  sub: string;
  email: string;
  idrol: number;
  isTemp?: boolean;
}
