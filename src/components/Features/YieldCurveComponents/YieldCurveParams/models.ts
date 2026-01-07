export interface YieldParams {
  beta0: number;
  beta1: number;
  beta2: number;
  lambda: number;
  fileUrl: string;
}

export interface YieldCurveParamsProps {
  params: YieldParams;
  date: string;
}
