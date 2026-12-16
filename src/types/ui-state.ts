export interface Notice {
  title: string;
  message: string;
  details?: string[];
}

export interface UIState {
  notice: Notice | null;
}

export interface UIActions {
  showNotice: (notice: Notice) => void;
  closeNotice: () => void;
}
