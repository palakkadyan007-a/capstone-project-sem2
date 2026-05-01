import { useTimerSettings } from '../context/TimerContext';

const Settings = () => {
  const { settings, updateSettings } = useTimerSettings();

  return (
    <div className="main-content">
      <h2>Settings</h2>

      <div style={{ marginTop: '20px' }}>
        <label>Focus Duration (minutes)</label>
        <input
          type="number"
          value={settings.focusDuration}
          onChange={(e) =>
            updateSettings({ focusDuration: Number(e.target.value) })
          }
        />
      </div>

      <div style={{ marginTop: '20px' }}>
        <label>Daily Goal (minutes)</label>
        <input
          type="number"
          value={settings.dailyGoal}
          onChange={(e) =>
            updateSettings({ dailyGoal: Number(e.target.value) })
          }
        />
      </div>
    </div>
  );
};

export default Settings;