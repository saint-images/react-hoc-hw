import moment from 'moment';
import React, {useState} from 'react';
import './App.css';

type DateTimeProps = {
  date: string;
};

function withPrettyDateTime(Component: React.ComponentType<DateTimeProps>) {
  const formatDateTime = (dateTime: string): string => {
    const now = moment();
    const date = moment(dateTime, 'YYYY-MM-DD HH:mm:ss');

    const diffMinutes = now.diff(date, 'minutes');
    if (diffMinutes < 60) {
      return diffMinutes + ' минут назад';
    }

    const diffHours = now.diff(date, 'hours');
    if (diffHours < 24) {
      return diffHours + ' часов назад';
    }

    const diffDays = now.diff(date, 'days');

    return diffDays + ' дней назад';
  };

  const WithPrettyDateTime = (props: DateTimeProps) => {
    return (
      <Component {...props} date={formatDateTime(props.date)} />
    );
  };

  const componentName = Component.displayName || Component.name;
  WithPrettyDateTime.displayName = `WithPrettyDateTime${componentName}`;

  return WithPrettyDateTime;
}

function DateTime(props) {
  return (
    <p className="date">{props.date}</p>
  )
}

function Video(props) {
  return (
    <div className="video">
      <iframe src={props.url} frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
      <DateTimePretty date={props.date} />
    </div>
  )
}

function VideoList(props) {
  return props.list.map(item => <Video url={item.url} date={item.date} />);
}

const DateTimePretty = withPrettyDateTime(DateTime);

export default function App() {
  const [list, setList] = useState([
    {
      url: 'https://www.youtube.com/embed/rN6nlNC9WQA?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2025-07-31 13:24:00'
    },
    {
      url: 'https://www.youtube.com/embed/dVkK36KOcqs?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2025-03-03 12:10:00'
    },
    {
      url: 'https://www.youtube.com/embed/xGRjCa49C6U?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2025-02-18 23:16:00'
    },
    {
      url: 'https://www.youtube.com/embed/RK1K2bCg4J8?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2025-11-20 12:10:00'
    },
    {
      url: 'https://www.youtube.com/embed/TKmGU77INaM?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2025-11-20 16:17:00'
    },
    {
      url: 'https://www.youtube.com/embed/TxbE79-1OSI?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2025-11-20 20:00:00'
    },
  ]);

  return (
    <VideoList list={list} />
  );
}
