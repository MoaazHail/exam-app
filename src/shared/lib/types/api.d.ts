declare type ErrorResponse = {
  code: number;
  message: string;
};

declare type PaginationMetadata = {
  currentPage: number;
  numberOfPages: number;
  limit: number;
};

declare type SuccessResponse<T> = {
  message: string;
} & T;

declare type ApiResponse<T> = {
} & (ErrorResponse | SuccessResponse<T>);
