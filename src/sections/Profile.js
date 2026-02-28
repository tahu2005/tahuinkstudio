import { IonIcon } from '@ionic/react';
import { checkmarkCircleSharp } from 'ionicons/icons';
import logo from '../../src/logo.jpg'

const profile = {
    fullname: 'Tahu ink.studio',
    bio: "Tattoos don't create value in themselves.",
    picture: logo,
    socialMedia: [
        { name: 'Facebook', url: 'https://www.facebook.com/pham.thanh.huy.396791' },
        { name: 'Instagram', url: 'https://www.instagram.com/theyoungdes/' },
        { name: 'Youtube', url: 'https://www.youtube.com/@37TYUH' },
        { name: 'Tiktok', url: 'https://www.tiktok.com/@tyuh_37' },
        
    ]
}

const colors = [
    "#1877F2",
    "#c32aa3",
    "#ff0000",
    "#ffffff"
];

function Button(props) {
    const style = {
        backgroundColor: colors[props.index]
    }

    return (
        <a href={props.url} className="button" style={style}>
            {props.name}
        </a>
    )
}

function Profile() {
    return (
        <section className="profile">
            <div className='m-auto w-full sm:w-[300px]'>
                <div className="mb-5">
                    <div className="profile-picture"><img src={profile.picture} alt={profile.name}></img></div>
                    <h1 className="profile-fullname">
                        {profile.fullname}
                        <IonIcon className='profile-fullname-check_mark' src={checkmarkCircleSharp} />
                    </h1>
                </div>

                <h1 className="profile-about">About</h1>
                <div className="profile-bio">{profile.bio}</div>

                <div className="social_media flex flex-col">
                    {profile.socialMedia.map((el, i) => <Button name={el.name} url={el.url} index={i} />)}
                </div>
            </div>
        </section>
    );
}

export default Profile;
