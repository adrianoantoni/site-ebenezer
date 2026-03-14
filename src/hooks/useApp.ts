import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { useContent } from '../context/ContentContext';
import { useNotification } from '../context/NotificationContext';

export const useApp = () => {
    const auth = useAuth();
    const settings = useSettings();
    const content = useContent();
    const notification = useNotification();

    return {
        ...auth,
        ...settings,
        ...content,
        ...notification
    };
};
