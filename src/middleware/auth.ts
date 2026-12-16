import type { Request, Response, NextFunction } from 'express';
import { supabaseAuth } from '../lib/supabase-server.ts';

interface AuthenticatedUser {
  uid: string;
  email: string | null;
  name?: string;
}

export interface AuthRequest extends Request {
  user?: AuthenticatedUser;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing token' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Empty token' });
    return;
  }

  try {
    const { data, error } = await supabaseAuth.auth.getUser(token);
    if (error || !data.user) {
      res.status(401).json({ error: 'Unauthorized: Invalid token' });
      return;
    }

    const metadata = data.user.user_metadata;
    const displayName = metadata['full_name'] ?? metadata['name'];
    req.user = {
      uid: data.user.id,
      email: data.user.email ?? null,
      ...(typeof displayName === 'string' ? { name: displayName } : {}),
    };
    next();
    return;
  } catch (error) {
    console.error('Error verifying Supabase access token:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid token' });
    return;
  }
};
