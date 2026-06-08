import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';

function Cards() {
  return (
    <CardGroup>
      <Card>
        <Card.Img variant="top" src="/unnamed.jpg" />
        <Card.Body>
          <Card.Title>Early Bird Parlay</Card.Title>
          <Card.Text>
            Parlay of the day: 2 units on over 7.5 total runs for Los Angeles Angels vs Cincinnati Reds and Pittsburgh Pirates
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted">Last updated 3 Hours ago</small>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Img variant="top" src="/winner.jpg" />
        <Card.Body>
          <Card.Title>Win of the Day</Card.Title>
          <Card.Text>
           1U for Under 1.5 bases 
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted">Last updated 3 mins ago</small>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Img variant="top" src="/winnerofweek.jpg" />
        <Card.Body>
          <Card.Title>Top Winner of the Week </Card.Title>
          <Card.Text>
            this weeks to communty winner in Hunchos corner is @J3 with a 2 leg parlay on Kevin Krawietz 1 set ML and Alexander Zverev ML 
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted">Last updated 3 mins ago</small>
        </Card.Footer>
      </Card>
    </CardGroup>
  );
}

export default Cards;