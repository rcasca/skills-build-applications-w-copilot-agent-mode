import React, { useEffect, useState } from 'react';

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const endpoint = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/activities/`;

  useEffect(() => {
    fetch(endpoint)
      .then(res => res.json())
      .then(data => {
        console.log('Fetched from:', endpoint);
        console.log('Activities data:', data);
        setActivities(data.results || data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching activities:', err);
        setLoading(false);
      });
  }, [endpoint]);

  if (loading) return (
    <div className="text-center mt-4">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2">Loading activities...</p>
    </div>
  );

  return (
    <div>
      <h2 className="mb-4">Activities</h2>
      {activities.length === 0 ? (
        <p className="text-muted">No activities found.</p>
      ) : (
        <div className="row g-3">
          {activities.map((activity, idx) => (
            <div className="col-md-6 col-lg-4" key={activity.id || idx}>
              <div className="card h-100 activity-card">
                <div className="card-body">
                  <h5 className="card-title">{activity.activity_type || activity.name || 'Activity'}</h5>
                  {activity.user && (
                    <p className="card-text mb-1">
                      <span className="fw-semibold">User:</span> {typeof activity.user === 'object' ? activity.user.username || activity.user.name : activity.user}
                    </p>
                  )}
                  {activity.duration && (
                    <p className="card-text mb-1">
                      <span className="fw-semibold">Duration:</span> {activity.duration}
                    </p>
                  )}
                  {activity.date && (
                    <p className="card-text mb-1">
                      <span className="fw-semibold">Date:</span> {new Date(activity.date).toLocaleDateString()}
                    </p>
                  )}
                  {activity.description && (
                    <p className="card-text text-muted small mt-2">{activity.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Activities;
