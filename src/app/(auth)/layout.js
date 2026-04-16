/**
 * Auth layout - Wraps login, register, forgot-password pages
 * Features: Split layout with decorative side, centered form
 */

import styles from './auth.module.css';

export const metadata = {
  title: 'Account | BabyBliss',
};

export default function AuthLayout({ children }) {
  return (
    <div className={styles.authLayout}>
      {children}
    </div>
  );
}