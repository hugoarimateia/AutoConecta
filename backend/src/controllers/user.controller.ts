import { Request, Response, NextFunction } from 'express';
import { updateMyProfileSchema } from '../validators/user.validator';
import * as userService from '../services/user.service';

export async function getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const profile = await userService.getMyProfile(req.user!.id);
    res.status(200).json({ user: profile });
  } catch (err) {
    next(err);
  }
}

export async function updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = updateMyProfileSchema.parse(req.body);
    const user = await userService.updateMyProfile(req.user!, parsed);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
}
