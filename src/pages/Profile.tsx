import { useEffect, useState } from "react";
import { IonPage, IonContent, IonHeader, IonToolbar, IonTitle, IonButton, IonCard, IonCardHeader, IonCardContent, IonAvatar, IonLabel, IonText, IonLoading, IonToast } from "@ionic/react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useHistory } from "react-router";

const Profile: React.FC = () => {
  const { token, logout } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const history = useHistory();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", color: "primary" as "primary" | "danger" | "success" });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        if (!token) return;
        setLoading(true);
        const res = await axios.get("https://elearning-backend-sand.vercel.app/api/users/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
      } catch (err) {
        logout();
        history.replace("/login");
      }
      finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [token, logout, history]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
            <IonTitle>Profile</IonTitle>
            <IonButton slot="end" color="medium" onClick={() => { setProfile(null); /* trigger reload effect */ window.location.reload(); }}>
              Refresh
            </IonButton>
            <IonButton slot="end" color="danger" onClick={() => { logout(); history.replace("/login"); }}>
              Logout
            </IonButton>
          </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>My Profile</h2>
        <IonCard>
          <IonCardHeader>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <IonAvatar>
                <img src={profile?.avatar || 'https://www.gravatar.com/avatar?d=mp'} alt="avatar" />
              </IonAvatar>
              <div>
                <IonLabel>
                  <h3>{profile?.name || profile?.email || 'No name'}</h3>
                  <IonText color="medium">{profile?.email}</IonText>
                </IonLabel>
              </div>
            </div>
          </IonCardHeader>
          <IonCardContent>
            {profile ? (
              <div>
                <p><strong>ID:</strong> {profile._id || profile.id}</p>
                <p><strong>Role:</strong> {profile.role || 'user'}</p>
              </div>
            ) : (
              <p>Loading profile...</p>
            )}
          </IonCardContent>
        </IonCard>

        <IonLoading isOpen={loading} message={'Fetching profile...'} />
        <IonToast isOpen={toast.show} onDidDismiss={() => setToast(s => ({ ...s, show: false }))} message={toast.message} color={toast.color} duration={2200} />
      </IonContent>
    </IonPage>
  );
};

export default Profile;
