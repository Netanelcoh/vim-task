export class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class UserPreferenceAlreadyExistsError extends AppError {
  constructor(
    public readonly userId: string,
    public readonly userPreferenceType: string,
  ) {
    super(`User ${userId} already has a preference of type ${userPreferenceType}`);
  }
}

